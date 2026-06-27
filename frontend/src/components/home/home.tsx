import {
    GoogleSignin,
    GoogleSigninButton,
    isErrorWithCode,
    isSuccessResponse,
    statusCodes,
} from '@react-native-google-signin/google-signin';
import { useState } from 'react';
import { View, Button } from 'react-native';

GoogleSignin.configure({
    webClientId: "288153553804-ssdb3a6o0e9j1er46j4ot48cpth1sgt5.apps.googleusercontent.com"
})
export default function ConnectionPage() {
    const [userinfo, setuserinfo] = useState<any>({ userInfo: null });

    async function handleGoogleSignIn() {
        try {
            await GoogleSignin.hasPlayServices();
            const response = await GoogleSignin.signIn();
            if (isSuccessResponse(response)) {
                setuserinfo({ userInfo: response.data });
            } else {
                // sign in was cancelled by user
            }
        } catch (error) {
            if (isErrorWithCode(error)) {
                switch (error.code) {
                    case statusCodes.IN_PROGRESS:
                        alert('Sign in is in progress already');
                        break;
                    case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
                        alert('Play services not available or outdated');
                        break;
                    default:
                        alert('An error occurred');
                }
            } else {
               console.error(error);
               alert('An unexpected error occurred');
            }
        }
    }
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Button title='Connect Gmail Account' onPress={handleGoogleSignIn} />
        </View>

    )
}