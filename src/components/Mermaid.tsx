import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: true,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Inter, sans-serif',
  themeVariables: {
    darkMode: true,
    background: '#0f172a',
    primaryColor: '#3b82f6',
    secondaryColor: '#10b981',
    tertiaryColor: '#1e293b',
    primaryTextColor: '#fff',
    secondaryTextColor: '#cbd5e1',
    lineColor: '#475569',
  }
});

interface MermaidProps {
  chart: string;
}

export default function Mermaid({ chart }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      mermaid.contentLoaded();
      // Generate a unique ID for each render to avoid conflicts
      const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
      mermaid.render(id, chart).then(({ svg }) => {
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      });
    }
  }, [chart]);

  return <div ref={containerRef} className="w-full flex justify-center mermaid-diagram" />;
}
