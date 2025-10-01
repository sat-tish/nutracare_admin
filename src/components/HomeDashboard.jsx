import React from 'react'
import CountInfoSection from './CountInfoSection'
import CurdSection from './CurdSection'
import GraphAndNewEntriesSection from './GraphAndNewEntriesSection'

const HomeDashboard = () => {
  return (
    <div>
      <CountInfoSection />
      <GraphAndNewEntriesSection />
      <CurdSection />
    </div>
  )
}

export default HomeDashboard
