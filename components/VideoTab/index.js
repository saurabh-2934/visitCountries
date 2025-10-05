import {VideoList, Image, Description, Para, Button} from './VideoTabStyle'

const VideoTab = props => {
  const {vititedItem, onRemoveVisit} = props

  const onRemove = () => {
    onRemoveVisit(vititedItem.id)
  }

  return (
    <VideoList>
      <Image src={vititedItem.imageUrl} alt="thumbnail" />
      <Description>
        <Para>{vititedItem.name}</Para>
        <Button type="button" onClick={onRemove}>
          Remove
        </Button>
      </Description>
    </VideoList>
  )
}

export default VideoTab
