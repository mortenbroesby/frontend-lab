import { DirectionPad } from '@lab/ui/direction-pad';
import { focusKey } from '@lab/demo-kit/focus';

export function RemotePad({ dispatch }: { dispatch: (key: string) => void }) {
  return (
    <DirectionPad
      className="tv-remote"
      onDirection={(direction) => dispatch(focusKey(direction))}
      onSelect={() => dispatch('Enter')}
      onBack={() => dispatch('Escape')}
    />
  );
}
