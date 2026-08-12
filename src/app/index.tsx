import {Image, View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform, Alert} from "react-native";
import { Input } from "../components/input";
import { Button } from "../components/Button";
import {Link} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import { useState } from "react";


export default function App(){
    const[email, setEmail] = useState("")
    const[password, setPassword] = useState("")

    function handleSignIn(){
        if (!email.trim() || !password.trim()){
            alert("Preencha e-mail e senha para entrar")
            return
        }
        alert(`Login realizado com ${email}`)
    }

    return(
        <SafeAreaView style={{flex: 1}}>
            <KeyboardAvoidingView
                style={{flex: 1}}
                behavior={Platform.select({ios: "padding", android: "height"})}
            >
                <ScrollView
                    contentContainerStyle={{flexGrow: 1}}
                    keyboardShouldPersistTaps = "handled"
                    showsVerticalScrollIndicator = {false}
                >
                    <View style={styles.container}>
                        <Image
                            source = {require('@/src/assets/img1.png')}
                            style={styles.img}
                        />
                        <Text style={styles.title}>Entrar {email}</Text>
                        <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha</Text>
                        <View style={styles.form}>
                            <Input placeholder="Email" keyboardType="email-address" onChangeText={(text) => (setEmail(text))}/>
                            <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
                            <Button 
                                label="Entrar"
                                onPress={handleSignIn}
                            />
                        </View>
                        <Text style={styles.footerText}>
                            Não tem conta? {" "}
                            <Link
                                href="/singin"
                                style={styles.footerLink}
                            >
                                Cadastre-se aqui.</Link>
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
    
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        padding: 32,
        backgroundColor: "#ffffff"
    },
    img:{
        width: "100%",
        height: 330,
        marginTop: 64,
        resizeMode: "contain"
    },
    title:{
        fontSize: 32,
        fontWeight: 900,
        marginTop: 30
    },
    subtitle:{
        fontSize: 16
    },
    form:{
        marginTop: 24,
        gap: 12
    },
    footerText:{
        textAlign: "center",
        marginTop: 24,
        color: "#585860"
    },
    footerLink:{
        color: "#032ad7",
        fontWeight: 700
    }
})

