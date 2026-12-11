import { Cpu, FileCode2, ShieldCheck, SlidersHorizontal } from 'lucide-react';

const ENGINE_META = {
  client: {
    label: '100% Client-Side',
    className: 'badge badge-green',
    Icon: ShieldCheck,
  },
  ffmpeg: {
    label: 'FFmpeg.wasm (Local)',
    className: 'badge badge-cyan',
    Icon: Cpu,
  },
  template: {
    label: 'Template-Based',
    className: 'badge badge-violet',
    Icon: FileCode2,
  },
  'rule-based': {
    label: 'Rule-Based (No AI)',
    className: 'badge badge-amber',
    Icon: SlidersHorizontal,
  },
};

export default function EngineBadge({ engine = 'client' }) {
  const meta = ENGINE_META[engine] || ENGINE_META.client;
  const BadgeIcon = meta.Icon;
  return (
    <span className={meta.className}>
      <BadgeIcon size={13} aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
