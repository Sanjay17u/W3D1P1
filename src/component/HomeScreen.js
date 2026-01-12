import React from 'react'
import { View, Text, Button } from 'react-native'

function HomeScreen ({ goToDetails }) {
    return (
        <>
            <View>
                <Text>HomeScreen</Text>

                <Button
                    title='Go To Details'
                    onPress={goToDetails}
                />
            </View>
        </>
    )
}



export default HomeScreen