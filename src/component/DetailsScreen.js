import React from 'react'
import { View, Text, Button } from 'react-native'

function DetailsScreen ({ goBack }) {
    return (
        <>
            <View>
                <Text>Details</Text>

                <Button
                    title='Go To Details'
                    onPress={ goBack }
                />
            </View>
        </>
    )
}



export default DetailsScreen