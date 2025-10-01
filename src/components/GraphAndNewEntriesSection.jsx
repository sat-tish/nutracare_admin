
import GraphColBox from '../commonComponents/GraphColBox'
import NewEntriesBox from '../commonComponents/NewEntriesBox'

const GraphAndNewEntriesSection = () => {
  return (
    <div className='w-full grid grid-cols-2 gap-2'>
     <GraphColBox name="Last 10 days Entries" graph="graph" />
     <NewEntriesBox />
      
      
      </div> 
  )
}

export default GraphAndNewEntriesSection
