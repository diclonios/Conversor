import { StyleSheet } from "react-native";
import { colors } from './src/styles/colors';


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 1,
    },
    scrollView: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 5,
        paddingTop: 80,
        paddingBottom: 24,
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 0,
    },
    subTitle: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    card: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
        marginBottom: 24
    },
    label: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 8,
    },
    currencyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginBotton: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    swapButton: {
        backgroundColor: colors.inputBackground,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24,
    },
    swapButtonText: {
        color: '#ffffff',
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '600',
    },
    convertButton: {
        backgroundColor: colors.secondary,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24,
    },
    convertButtonDisabled: {
        backgroundColor: colors.secondary,
    }})