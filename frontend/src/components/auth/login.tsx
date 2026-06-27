import { useState } from 'react';
import { TextInput, View, Text, Button } from 'react-native';
import GridBackground from '@/src/libs/gridbackground';
import { useRouter } from 'expo-router';

type User = {
    username: string;
    password: string;
}


export default function HomeScreen() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    console.log("username is", username, "password is", password);
    async function handleLogin() {
        console.log("username is", username, "password is", password);
        const response = await fetch(
            "http://192.168.29.234:5000/graphql",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    query: `
        mutation CheckUser(
          $username: String!,
          $password: String!
        ) {
          checkuser(
            Username: $username,
            Password: $password
          ) {
            Password
          }
        }
      `,
                    variables: {
                        username: username,
                        password: password,
                    },
                }),
            }
        );
        try {

            const data = await response.json();
            if(data.errors){
                alert(data.errors[0].message);
                return;
            }
            router.push("/home");
           
        } catch (error) {
            console.error("Error logging in user:", error);
            alert("Error logging in user");
        }
    }
    return (
        <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <GridBackground />
            <View style={{ backgroundColor: 'rgba(255, 251, 251, 0.86)', padding: 20, borderRadius: 10, width: '70%', height: '50%', alignItems: 'center' }}>
                <View>
                    <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>Login</Text>
                </View>
                <View style={{ width: '100%', alignItems: 'center' }}>
                    <TextInput value={username} onChangeText={setUsername} placeholder="Username" placeholderTextColor="black" style={{ backgroundColor: 'white', padding: 10, borderRadius: 5, marginBottom: 10, color: 'black', width: '80%' }} />
                    <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor="black" style={{ backgroundColor: 'white', padding: 10, borderRadius: 5, color: 'black', width: '80%' }} />
                </View>
                <View>
                    <Button onPress={() => handleLogin()} title="Login" />
                </View>
            </View>
            <View>
             <Text onPress={(() => router.navigate("/register"))} style={{ color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>Do not have a account?Register</Text>
            </View>
        </View>

    );
}