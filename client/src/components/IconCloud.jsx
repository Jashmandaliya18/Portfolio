import React, { useEffect, useState } from 'react';
import { Cloud, fetchSimpleIcons, renderSimpleIcon } from 'react-icon-cloud';

const cloudProps = {
  containerProps: {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      paddingTop: '20px',
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: 'default',
    tooltip: 'native',
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: '#0000',
    maxSpeed: 0.04,
    minSpeed: 0.02,
    dragControl: true,
    textHeight: 25,
  },
};

export default function IconCloud({ iconSlugs }) {
  const [data, setData] = useState();

  useEffect(() => {
    fetchSimpleIcons({ slugs: iconSlugs }).then(setData);
  }, [iconSlugs]);

  const renderedIcons = React.useMemo(() => {
    if (!data) return null;

    return Object.values(data.simpleIcons).map((icon) => {
      // Create a nice glow effect around the icons to match the theme
      const isDarkIcon = icon.slug === 'github' || icon.slug === 'docker' || icon.hex === '000000';
      const aProps = {
        href: undefined,
        target: undefined,
        rel: undefined,
        onClick: (e) => e.preventDefault(),
        style: { cursor: 'pointer' }
      };
      
      const imgProps = {
         style: {
            filter: `drop-shadow(0px 0px 8px #${isDarkIcon ? 'ffffff' : icon.hex})`,
            backgroundColor: isDarkIcon ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
            borderRadius: isDarkIcon ? '50%' : '0',
            padding: isDarkIcon ? '2px' : '0'
         }
      }

      return renderSimpleIcon({
        icon,
        size: 42,
        aProps,
        imgProps
      });
    });
  }, [data]);

  return (
    <Cloud {...cloudProps}>
      {renderedIcons}
    </Cloud>
  );
}
