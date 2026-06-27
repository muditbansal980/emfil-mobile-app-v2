import { useState } from 'react';
import { TextInput, View, Text, Button } from 'react-native';
import GridBackground from '@/src/libs/gridbackground';
import { useRouter } from 'expo-router';
type User = {
    username: string;
    email: string;
    password: string;
}


export default function RegisterScreen() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // console.log("username is", username, "email is", email, "password is", password);
    async function handleRegister() {
        console.log("username is", username, "email is", email, "password is", password);
        const response = await fetch(
            "http://192.168.29.234:5000/graphql",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    query: `
        mutation CreateUser(
          $username: String!,
          $email: String!,
          $password: String!
        ) {
          createUser(
            Username: $username,
            Email: $email,
            Password: $password
          ) {
            Password
          }
        }
      `,
                    variables: {
                        username: username,
                        email: email,
                        password: password,
                    },
                }),
            }
        );

        const data = await response.json();
        if(data.errors) {
            alert(data.errors[0].message);
            return;
        }
        alert("User created successfully");


        console.log(data);
    }
    return (
        <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <GridBackground />
            <View style={{ backgroundColor: 'rgba(255, 251, 251, 0.86)', padding: 20, borderRadius: 10, width: '70%', height: '50%', alignItems: 'center' }}>
                <View>
                    <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>Register</Text>
                </View>
                <View style={{ width: '100%', alignItems: 'center' }}>
                    <TextInput value={username} onChangeText={setUsername} placeholder="Username" placeholderTextColor="black" style={{ backgroundColor: 'white', padding: 10, borderRadius: 5, marginBottom: 10, color: 'black', width: '80%' }} />
                    <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor="black" style={{ backgroundColor: 'white', padding: 10, borderRadius: 5, marginBottom: 10, color: 'black', width: '80%' }} />
                    <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor="black" style={{ backgroundColor: 'white', padding: 10, borderRadius: 5, color: 'black', width: '80%' }} />
                </View>
                <View>
                    <Button onPress={() => handleRegister()} title="Register" />
                </View>
            </View>
            <View>
                <Text onPress={(() => router.navigate("/"))} style={{ color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>Already have an account? Login</Text>
            </View>
        </View>

    );
}