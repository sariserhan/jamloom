"""Execute the existing musical pipelines inside an isolated worker job directory."""
import json
from pathlib import Path
import os
import shutil
import sys
import time

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT/'scripts'))
from generation_timing import timed


@timed('pipeline')
def run(work):
    payload = json.loads((work/'request.json').read_text())
    from song_duration import LIMITS
    payload.setdefault('duration_seconds',LIMITS[(work/'product.txt').read_text()]['legacy'])
    if (work/'product.txt').read_text() == 'music-dna':
        import music_dna_song
        from dna_direction import direction_for
        from singing_response import digest
        request = {**payload, 'direction': direction_for(music_dna_song.favorites(payload['profile']))}
        (work/'input.json').write_text(json.dumps(request))
        # Same clock as the handler's timeout, so a second take is only tried when it fits.
        started=int(os.environ.get('JAMLOOM_TIMING_START_NS',time.monotonic_ns()))/1e9
        timeout=os.environ.get('JAMLOOM_DEADLINE_SECONDS')
        music_dna_song.run(work, started+int(timeout) if timeout else None)
        if json.loads((work/'status.json').read_text())['state'] != 'completed':
            raise ValueError('Song did not pass technical checks')
        fit = json.loads((work/'fit.json').read_text())
        if (fit.get('technical') != 'PASS' or fit.get('delivery_policy') != 'style-guidance-v1' or
                type(fit.get('accepted')) is not bool or fit['audio_sha256'] != digest(work/'singer/singer.wav')):
            raise ValueError('Song receipt mismatch')
        shutil.copyfile(work/'singer/singer.wav', work/'audio.wav')
        performance=json.loads((work/'singer/complete.json').read_text())
        if performance['audio_sha256']!=fit['audio_sha256']:raise ValueError('Singer receipt mismatch')
        result = {'plan': json.loads((work/'plan.json').read_text()), 'fit': fit,
                  'performance': {'audio_sha256':performance['audio_sha256'],'vocal_identity':performance.get('vocal_identity')},
                  'takes': json.loads((work/'takes.json').read_text())}
    else:
        import singer_studio
        singer_studio.OUTPUT = work/'improvise'
        _, audio, lyrics, _, _ = singer_studio.make_reply(str(work/'source'), payload.get('phrase', ''),
            payload['voice'], payload['genre'], payload['consent'], payload['duration_seconds'], energy=payload.get('energy'))
        shutil.copyfile(audio, work/'audio.wav')
        result = {'lyrics': lyrics, 'arrangement': json.loads(Path(audio).with_name('complete.json').read_text())}
    (work/'result.json').write_text(json.dumps(result, allow_nan=False))


if __name__ == '__main__':
    run(Path(sys.argv[1]).resolve())
