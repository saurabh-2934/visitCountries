import {List, Para, Button, NoPara} from './ListStyle'

const ListItem = props => {
  const {eachData, onVisiting} = props

  const onVisit = () => {
    onVisiting(eachData.id)
  }

  return (
    <List>
      <Para>{eachData.name}</Para>
      {!eachData.isVisited && (
        <Button
          type="button"
          bgColor="#3b82f6"
          color="#ffffff"
          onClick={onVisit}
        >
          Visit
        </Button>
      )}
      {eachData.isVisited && <NoPara type="button">Visited</NoPara>}
    </List>
  )
}

export default ListItem
