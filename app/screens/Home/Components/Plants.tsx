import { FlatList, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import FastImage, { ImageStyle as FastImageStyle } from "react-native-fast-image"
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { spacing } from '@/theme'
import { useQueryHook } from '@/services/api/api.client'
import { BaseResponse, GetCategoriesRequest, GetCategoriesResponse } from '@/services/api'
import { SERVICES } from '@/services/api/api.services'
import { Text } from '@/components'
import { colorsPalette } from '@/theme/colorsPalette'
import { shadow } from '@/utils/shadow'

type Props = {
    search?: string
}

const Plants = (props: Props) => {

    const { search } = props

    const { data } = useQueryHook<GetCategoriesRequest, BaseResponse<GetCategoriesResponse>>({
        service: SERVICES.COMMON.GET_CATEGORIES,
        method: "get",
        params: {} as unknown as GetCategoriesRequest
    })

    return (
        <FlatList
            data={search ? data?.data?.filter((item: any) => item.title.toLowerCase().includes(search.toLowerCase())) : data?.data}
            keyExtractor={(item, index) => index.toString()}
            numColumns={2}
            columnWrapperStyle={$container}
            renderItem={({ item }) => {
                return (
                    <View style={$cardView}>
                        <FastImage
                            source={{
                                uri: item?.image?.url,
                                priority: FastImage.priority.normal,
                                cache: FastImage.cacheControl.immutable,
                            }}
                            style={$image}
                            resizeMode={FastImage.resizeMode.contain}
                        />
                        <Text text={item?.title} style={$textStyle} />
                    </View>
                )
            }}
        />
    )
}

export default Plants

const $container: ViewStyle = {
    justifyContent: 'space-around',
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
    ...shadow(1)
}
const $cardView: ViewStyle = { width: (wp(100) - (spacing.lg * 2) - spacing.md) / 2 }
const $image: FastImageStyle = {
    height: 200,
    width: (wp(100) - (spacing.lg * 2) - spacing.md) / 2,
    borderRadius: 12,
    backgroundColor: colorsPalette.white,
    borderWidth: .5,
    borderColor: colorsPalette.borderColor,
}
const $textStyle: TextStyle = {
    color: colorsPalette.black,
    position: "absolute",
    fontWeight: "500",
    fontSize: 16,
    lineHeight: 21,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm
}
