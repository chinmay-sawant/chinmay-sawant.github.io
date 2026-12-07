import './ProjectArtwork.css';

const ProjectArtwork = ({ kind }) => {
  if (kind === 'frame') {
    return (
      <svg className="schematic-svg" viewBox="0 0 320 120" fill="none" aria-hidden="true">
        <rect x="16" y="24" width="78" height="32" rx="5" stroke="currentColor" strokeOpacity="0.4" />
        <text x="26" y="44" fill="currentColor" fillOpacity="0.7" fontSize="9" fontFamily="JetBrains Mono, monospace">HTML/CSS</text>
        <rect x="16" y="64" width="78" height="32" rx="5" stroke="var(--accent)" strokeOpacity="0.75" fill="var(--accent-soft)" />
        <text x="36" y="84" fill="var(--accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">GO RPC</text>
        <path d="M98 40h20v20h18m-38 20h20V60m12-5 6 5-6 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="142" y="18" width="162" height="84" rx="7" stroke="currentColor" strokeOpacity="0.55" />
        <path d="M142 36h162" stroke="currentColor" strokeOpacity="0.28" />
        <circle cx="154" cy="27" r="2.5" fill="currentColor" fillOpacity="0.45" />
        <circle cx="163" cy="27" r="2.5" fill="currentColor" fillOpacity="0.45" />
        <circle cx="172" cy="27" r="2.5" fill="currentColor" fillOpacity="0.45" />
        <rect x="154" y="46" width="54" height="44" rx="4" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="216" y="46" width="76" height="18" rx="4" stroke="var(--accent)" strokeOpacity="0.7" fill="var(--accent-soft)" />
        <rect x="216" y="70" width="76" height="20" rx="4" stroke="currentColor" strokeOpacity="0.3" />
      </svg>
    );
  }

  if (kind === 'editor') {
    return (
      <svg className="schematic-svg" viewBox="0 0 320 120" fill="none" aria-hidden="true">
        <rect x="16" y="18" width="288" height="84" rx="7" stroke="currentColor" strokeOpacity="0.5" />
        <path d="M16 36h288M86 36v66" stroke="currentColor" strokeOpacity="0.28" />
        <circle cx="28" cy="27" r="2.5" fill="currentColor" fillOpacity="0.45" />
        <circle cx="37" cy="27" r="2.5" fill="currentColor" fillOpacity="0.45" />
        <circle cx="46" cy="27" r="2.5" fill="currentColor" fillOpacity="0.45" />
        <path d="M28 50h40M28 62h32M28 74h44M28 86h28" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="98" y="46" width="194" height="14" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.6" />
        <path d="M106 53h92M106 72h124M106 84h84" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
        <text x="252" y="29" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DIFF</text>
      </svg>
    );
  }

  if (kind === 'document') {
    return (
      <svg className="schematic-svg" viewBox="0 0 320 120" fill="none" aria-hidden="true">
        <rect x="16" y="24" width="76" height="72" rx="6" stroke="currentColor" strokeOpacity="0.35" />
        <text x="26" y="44" fill="currentColor" fillOpacity="0.65" fontSize="9" fontFamily="JetBrains Mono, monospace">JSON</text>
        <path d="M26 56h48M26 66h36M26 76h54" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M98 60h34m-6-5 6 5-6 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="138" y="34" width="52" height="52" rx="6" stroke="var(--accent)" strokeOpacity="0.8" fill="var(--accent-soft)" />
        <text x="148" y="64" fill="var(--accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">WASM</text>
        <path d="M196 60h34m-6-5 6 5-6 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="236" y="20" width="68" height="80" rx="6" stroke="currentColor" strokeOpacity="0.55" />
        <path d="M248 38h44M248 50h30M248 64h44M248 74h44M248 84h26" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'layout') {
    return (
      <svg className="schematic-svg" viewBox="0 0 320 120" fill="none" aria-hidden="true">
        <rect x="16" y="22" width="84" height="76" rx="6" stroke="currentColor" strokeOpacity="0.35" />
        <text x="26" y="42" fill="currentColor" fillOpacity="0.65" fontSize="9" fontFamily="JetBrains Mono, monospace">&lt;html&gt;</text>
        <path d="M28 54h46M36 66h46M28 78h34" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M106 60h30m-5-5 5 5-5 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="142" y="22" width="162" height="76" rx="6" stroke="currentColor" strokeOpacity="0.5" />
        <rect x="152" y="32" width="142" height="16" rx="3" stroke="var(--accent)" strokeOpacity="0.7" fill="var(--accent-soft)" />
        <rect x="152" y="54" width="66" height="34" rx="3" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="224" y="54" width="70" height="34" rx="3" stroke="currentColor" strokeOpacity="0.35" />
      </svg>
    );
  }

  if (kind === 'vector') {
    return (
      <svg className="schematic-svg" viewBox="0 0 320 120" fill="none" aria-hidden="true">
        <path d="M24 88 C 68 18, 128 102, 174 32" stroke="var(--accent)" strokeWidth="1.8" />
        <circle cx="24" cy="88" r="3.5" fill="var(--accent)" />
        <circle cx="174" cy="32" r="3.5" fill="var(--accent)" />
        <path d="M24 88 L 68 18 M174 32 L 128 102" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
        <rect x="206" y="24" width="90" height="72" rx="6" stroke="currentColor" strokeOpacity="0.45" />
        <path d="M224 24v72M242 24v72M260 24v72M278 24v72M206 42h90M206 60h90M206 78h90" stroke="currentColor" strokeOpacity="0.18" />
        <rect x="242" y="42" width="18" height="18" fill="var(--accent-soft)" stroke="var(--accent)" />
      </svg>
    );
  }

  return (
    <svg className="schematic-svg" viewBox="0 0 320 120" fill="none" aria-hidden="true">
      <circle cx="54" cy="60" r="14" stroke="var(--accent)" fill="var(--accent-soft)" />
      <text x="45" y="63" fill="var(--accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">AST</text>
      <path d="M68 60h28M96 34v52M96 34h26M96 60h26M96 86h26" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="122" y="24" width="76" height="20" rx="4" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="122" y="50" width="76" height="20" rx="4" stroke="var(--accent)" fill="var(--accent-soft)" />
      <rect x="122" y="76" width="76" height="20" rx="4" stroke="currentColor" strokeOpacity="0.4" />
      <path d="M204 60h28m-5-5 5 5-5 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="238" y="34" width="66" height="52" rx="6" stroke="currentColor" strokeOpacity="0.5" />
      <path d="M248 52h46M248 64h34M248 74h22" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

export default ProjectArtwork;
