import React from 'react'
import TailStyle from './TailwindCSS/TailStyle'
import ColorChart from './TailwindCSS/ColorChart'
import Flexbox from './TailwindCSS/Flexbox'
import PerfectCenter from './TailwindCSS/PerfectCenter';
import LearnGrid from './TailwindCSS/LearnGrid';
import GridCol from './TailwindCSS/GridCol';
import AutoFit from './TailwindCSS/AutoFit';
const App = () => {
  return (
    <div>
    <TailStyle />
    <ColorChart />
    <Flexbox />

    <PerfectCenter />
    <LearnGrid />
    <GridCol />
    <AutoFit />
    </div>
  )
}

export default App