import React from 'react';

const makePixelIcon = (art: string[], palette: Record<string, string>) => {
  const height = art.length;
  const width = Math.max(...art.map(row => row.length));
  
  return ({ size = 32, className = '' }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox={`0 0 ${width} ${height}`} className={className} shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      {art.map((row, y) => 
        row.split('').map((char, x) => {
          if (char === ' ' || !palette[char]) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={palette[char]} />
        })
      )}
    </svg>
  );
};

const PALETTE: Record<string, string> = {
  b: '#000000',
  w: '#ffffff',
  g: '#c0c0c0',
  d: '#808080',
  y: '#ffff00',
  Y: '#808000',
  B: '#0000aa',
  L: '#00ffff', // cyan
  G: '#00ff00',
  c: '#00ffff',
  C: '#008080',
  r: '#ff0000',
  R: '#800000',
  s: '#c0c0c0',
  S: '#808080',
  a: '#008000', // dark green
};

export const FolderIcon = makePixelIcon([
  "  bbbbb         ",
  " byyyybb        ",
  "byyyyyyybbbbbbb ",
  "byyyyyyyyyyyyyb ",
  "bbbbbbbbbbbbbbb ",
  "bwYyYyYyYyYyYdb ",
  "byYyYyYyYyYyYyb ",
  "bwYyYyYyYyYyYdb ",
  "byYyYyYyYyYyYyb ",
  "bwYyYyYyYyYyYdb ",
  "byYyYyYyYyYyYyb ",
  "bbbbbbbbbbbbbbb "
], PALETTE);

export const ComputerIcon = makePixelIcon([
  "   bbbbbbbbbb   ",
  "  bssssssssssb  ",
  " bssssssssssddb ",
  " bsbbbbbbbbbddb ",
  " bsbBBBBBBbbddb ",
  " bsbBwwBBBbbddb ",
  " bsbBwwBBBbbddb ",
  " bsbBBBBBBbbddb ",
  " bsbbbbbbbbbddb ",
  " bssssssssssddb ",
  "  bbbbbbbbbbbb  ",
  " bbbbbbbbbbbbbb ",
  " bwssssssssssdb ",
  " bwGsssssbbssdb ",
  " bbbbbbbbbbbbbb "
], PALETTE);

export const GlobeIcon = makePixelIcon([
  "     bbbbb      ",
  "   bbBBBBBbb    ",
  "  bBBGaGBBBBb   ",
  " bBBGaaGBBBBBb  ",
  " bBaaGBBaGaBBb  ",
  " bBBaGBBBaGaBb  ",
  " bBBBBBBBBBBBb  ",
  "  bBBBBBBBBbbbb ",
  "   bbBBBBbbccccb",
  "     bbbbbccwccb",
  "         bccccbb",
  "          bbbbsb",
  "           bbwRb",
  "            bwRb",
  "             bRb",
  "              bb"
], PALETTE);

export const HourglassIcon = makePixelIcon([
  "bbbbbbbbbbbbbb",
  "bbbbbbbbbbbbbb",
  " bwwwwwwwwwwb ",
  " bwbwbwbwbwbw ",
  " bwwbwbwbwbww ",
  "  bwwbwbwbww  ",
  "   bwwbwbww   ",
  "    bwwwwb    ",
  "     bbbb     ",
  "    bwwwwb    ",
  "   bwwbbwwb   ",
  "  bwwbbbbwwb  ",
  " bwwbbbbbbwwb ",
  " bwbwbwbwbwbw ",
  " bwwwwwwwwwwb ",
  "bbbbbbbbbbbbbb",
  "bbbbbbbbbbbbbb"
], PALETTE);

export const CDIcon = makePixelIcon([
  "      bbbb      ",
  "    bbgLcybb    ",
  "   bgLcygcygb   ",
  "  bgLcyggcyggb  ",
  " bgLcybbbbcyggb ",
  " bgLcybwwbbcygb ",
  " bgycybwwbbcygb ",
  " bggcybbbbcyggb ",
  " bgggcyyycygggb ",
  " bggggggggggggb ",
  "bbbbbbbbbbbbbbbb",
  "bwssssssssssssdb",
  "bwGssssssbbsssdb",
  "bbbbbbbbbbbbbbbb"
], PALETTE);

export const WindowsLogoIcon = makePixelIcon([
  " bbbbbbbbbbbbbb ",
  " bssssssssssssb ",
  " bsbbbbbbbbbbsb ",
  " bsbRRRbbGGGbsb ",
  " bsbRRRbbGGGbsb ",
  " bsbbbbbbbbbbsb ",
  " bsbBBBbbYYYbsb ",
  " bsbBBBbbYYYbsb ",
  " bsbbbbbbbbbbsb ",
  " bssssssssssssb ",
  " bbbbbbbbbbbbbb "
], PALETTE);
