import { FlatList, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import FastImage, { ImageStyle as FastImageStyle } from "react-native-fast-image"
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { spacing } from '@/theme'
import { useQueryHook } from '@/services/api/api.client'
import { BaseResponse, GetQuestionslResponse, GetQuestionsRequest } from '@/services/api'
import { SERVICES } from '@/services/api/api.services'
import { Text } from '@/components'
import { colorsPalette } from '@/theme/colorsPalette'
import { translate } from '@/i18n'

type Props = {
    search?: string
}

const Questions = (props: Props) => {

    const { search } = props

    const { data: questionsData } = useQueryHook<GetQuestionsRequest, BaseResponse<GetQuestionslResponse>>({
        service: SERVICES.COMMON.GET_QUESTIONS,
        method: "get",
        params: {} as unknown as GetQuestionsRequest
    })

    return (
        <View>
            <Text text={translate("common:getstarted_button")} style={$textCategoryStyle} />
            <FlatList
                data={search ? questionsData?.filter((item: any) => item.title.toLowerCase().includes(search.toLowerCase())) : questionsData}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={$container}
                renderItem={({ item }) => {
                    return (
                        <View style={$cardView}>
                            <FastImage
                                source={{
                                    uri: item?.image_uri,
                                    priority: FastImage.priority.normal,
                                    cache: FastImage.cacheControl.immutable,
                                }}
                                style={$image}
                                resizeMode={FastImage.resizeMode.cover}
                            />
                            <Text text={item?.title} style={$textStyle} />
                        </View>
                    )
                }}
            />
        </View>

    )
}

export default Questions

const $container: ViewStyle = { marginHorizontal: spacing.md, marginTop: spacing.md }
const $cardView: ViewStyle = { marginHorizontal: spacing.xs }
const $image: FastImageStyle = { height: 200, width: wp(65), borderRadius: 12 }
const $textStyle: TextStyle = {
    color: colorsPalette.white,
    position: "absolute",
    top: spacing.xxxl + spacing.xxxl,
    fontWeight: "500",
    fontSize: 15,
    lineHeight: 20,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm
}
const $textCategoryStyle: TextStyle = {
    fontWeight: "500",
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -.24,
    color: colorsPalette.black,
    marginLeft: spacing.lg
}
