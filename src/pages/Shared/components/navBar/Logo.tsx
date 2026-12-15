import React from 'react';
import optidigital34 from '../../../../assets/img/optidigital-34.png'
import { Box } from '@mui/material';

interface ProfPrebidLogoProps {
  version?: string;
  size?: number;
  barColor?: string;
  textColor?: string;
}

const ProfPrebidLogo: React.FC<ProfPrebidLogoProps> = ({ version = 'v0.3', textColor = '#1A73E8' }) => {
  const barHeight = 5;
  const gap = 5.25;

  return (
    <>
      <Box sx={{ ml: 1 }}>
        <img src={optidigital34} alt="" />
        <svg width={110} height={28} viewBox="0 0 200 56" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="20" fontSize="28" fontFamily="roboto" fontWeight="bold" fill={textColor}>
            Optidigital
          </text>
          <text x="3" y="50" fontSize="28" fontFamily="roboto" fontWeight="bold" fill={textColor}>
            Professor
          </text>

          <text x="135" y="50" fontSize="26" fontFamily="roboto" fill={textColor}>
            {version}
          </text>
        </svg>
      </Box>



    </>

  );
};

export default ProfPrebidLogo;
