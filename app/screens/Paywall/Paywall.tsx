import React from 'react';
import { View, ImageBackground, ViewStyle } from 'react-native';
import Modal from 'react-native-modal';
import { Button, Icon } from 'app/components';
import { spacing } from 'app/theme';
import { Images } from '@/theme/images';
import { colorsPalette } from '@/theme/colorsPalette';
import FeaturesCard from './Components/FeaturesCard';
import SubscriptionCard from './Components/SubscriptionCard';
import PayWallFooter from './Components/PayWallFooter';
import PremiumHeader from './Components/PremiumHeader';


const Paywall = ({ isVisible, onClose }: any) => {

    return (
        <Modal
            isVisible={isVisible}
            onBackdropPress={onClose}
            style={$modal}
            animationIn="slideInUp"
            animationOut="slideOutDown"
            animationOutTiming={1000}
            animationInTiming={1000}
        >
            <View style={$modalContent}>
                <ImageBackground resizeMode="cover" source={Images.payWallBack} style={$imageBackground}>
                    <Button preset='none' onPress={onClose} style={$closeButton}>
                        <Icon icon='x' size={24} color={colorsPalette.white} />
                    </Button>
                    <View style={$contentContainer}>
                        <PremiumHeader />
                        <FeaturesCard />
                        <SubscriptionCard />
                        <PayWallFooter />
                    </View>
                </ImageBackground>
            </View >
        </Modal >
    );
};

const $contentContainer: ViewStyle = {
    flex: 1,
    paddingTop: 320,
    paddingHorizontal: spacing.sm,
}

const $closeButton: ViewStyle = {
    right: spacing.md,
    top: spacing.xxxl,
    position: "absolute",
}

const $modal: ViewStyle = {
    justifyContent: 'flex-end',
    margin: 0,
}

const $modalContent: ViewStyle = {
    height: '100%',
    backgroundColor: colorsPalette.payWallBackground,
    borderRadius: 20,
    overflow: 'hidden',
}

const $imageBackground: ViewStyle = {
    height: '90%',
    width: '100%',
}


export default Paywall;


