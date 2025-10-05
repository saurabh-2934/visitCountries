import {Component} from 'react'
import ListItem from '../ListItem'
import VideoTab from '../VideoTab'

import {
  HomeContainer,
  Heading,
  CountryList,
  VideoTabContainer,
  Novideo,
  NoPara,
} from './homeStyle'

const initialCountriesList = [
  {
    id: '53c9c67a-c923-4927-8a75-fdfc4bc5ec61',
    name: 'Australia',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-australia-img.png',
    isVisited: false,
  },
  {
    id: '8baa8029-fb2c-4f06-bfcc-3dc9ad12b24d',
    name: 'Canada',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-canada-img.png',
    isVisited: false,
  },
  {
    id: '1b520f98-6548-41f3-816e-c8b887865172',
    name: 'Greenland',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-greenland-img.png',
    isVisited: false,
  },
  {
    id: '25841996-fbfd-4554-add4-4c94082c8ccd',
    name: 'India',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-india-img.png',
    isVisited: true,
  },
  {
    id: '603c3568-13b0-11ec-82a8-0242ac130003',
    name: 'Netherlands',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-netherland-img.png',
    isVisited: false,
  },
  {
    id: '3c988dec-55e1-477d-a9e2-b354fd559849',
    name: 'Portugal',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-portugal-img.png',
    isVisited: false,
  },
  {
    id: 'd766f754-34f7-413e-81ec-9992821b97fa',
    name: 'Switzerland',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-switzerland-img.png',
    isVisited: false,
  },
  {
    id: '7ebb4e04-b124-417f-a69e-564a456d70f1',
    name: 'Thailand',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-thailand-img.png',
    isVisited: false,
  },
  {
    id: '1e4b1dcd-6ace-4dde-ad8d-675927d5ae47',
    name: 'United Kingdom',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-united-kingdom-img.png',
    isVisited: true,
  },
  {
    id: 'e76da8ca-bc48-4981-902b-a4d2d46feb6d',
    name: 'Venezuela',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/visit-countries-venezuela-img.png',
    isVisited: false,
  },
]

class Home extends Component {
  state = {countries: initialCountriesList, visitedList: []}

  componentDidMount() {
    const visitedList = initialCountriesList.filter(
      eachData => eachData.isVisited === true,
    )

    this.setState({visitedList})
  }

  onVisiting = id => {
    // const country = initialCountriesList.find(item => item.id === id)
    // if (country) {
    //   country.isVisited = true
    // }

    // const visitList = initialCountriesList.filter(
    //   eachData => eachData.id === id,
    // )

    // const isVisitedVal = visitList[0].isVisited ? visitList[0].isVisited : true

    this.setState(prev => ({
      countries: prev.countries.map(country =>
        country.id === id ? {...country, isVisited: true} : country,
      ),
    }))
  }

  onRemoveVisit = id => {
    // const country = initialCountriesList.find(item => item.id === id)
    // if (country) {
    //   country.isVisited = false
    // }

    // const {visitedList} = this.state

    // const removedList = visitedList.filter(eachData => eachData.id !== id)

    // this.setState({visitedList: removedList})

    this.setState(prev => ({
      countries: prev.countries.map(country =>
        country.id === id ? {...country, isVisited: false} : country,
      ),
    }))
  }

  render() {
    const {countries} = this.state
    const visitedList = countries.filter(c => c.isVisited)

    const sortList = visitedList.sort((a, b) => a.name.localeCompare(b.name))

    return (
      <HomeContainer>
        <Heading>Countries</Heading>
        <CountryList>
          {countries.map(eachData => (
            <ListItem
              key={eachData.id}
              eachData={eachData}
              onVisiting={this.onVisiting}
            />
          ))}
        </CountryList>
        <Heading>Visited Countries</Heading>
        <VideoTabContainer>
          {sortList.length === 0 && (
            <Novideo>
              <NoPara>No Countries Visited Yet</NoPara>
            </Novideo>
          )}
          {sortList.map(vititedItem => (
            <VideoTab
              key={vititedItem.id}
              vititedItem={vititedItem}
              onRemoveVisit={this.onRemoveVisit}
            />
          ))}
        </VideoTabContainer>
      </HomeContainer>
    )
  }
}

export default Home
