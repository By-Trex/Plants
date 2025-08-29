import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

const SwitchButton = ({ label, value, onValueChange }) => {
    return (
        <View style={styles.container}>
            <Switch
                trackColor={{ false: '#ccc', true: '#4cd137' }}
                thumbColor={value ? '#fff' : '#fff'}
                ios_backgroundColor="#ccc"
                onValueChange={onValueChange}
                value={value}
            />
            {label && <Text style={styles.label}>{label}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    label: {
        fontSize: 16,
        color: '#333',
        marginLeft: 10,
    },
});

export default SwitchButton;
