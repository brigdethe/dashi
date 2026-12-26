import type { CSSProperties } from 'react';
import SkyGradient from './blue-sky';

const MESH_FILL: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  aspectRatio: 'auto',
};

/** Full-screen FeralUI Blue sky mesh behind the dashboard board. */
export function ShellMeshBackground() {
  return (
    <div className="shell-mesh" aria-hidden="true">
      <SkyGradient className="feral-gradient-export" style={MESH_FILL} />
    </div>
  );
}
