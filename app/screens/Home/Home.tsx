import React, { useState } from 'react'
import Screen from '@/components/Screen'
import Questions from './Components/Questions'
import Plants from './Components/Plants'
import PremiumCard from './Components/PremiumCard'
import HomeHeader from './Components/HomeHeader'

type Props = {}

const Home = (props: Props) => {
    const [searchText, setsearchText] = useState<string>("")

    return (
        <Screen
            hideHeader
            useInsets
        >
            <HomeHeader onPress={(text) => setsearchText(text)} />
            <PremiumCard />
            <Questions search={searchText} />
            <Plants search={searchText} />
        </Screen >
    )
}

export default Home
