import {Image, View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform} from "react-native";
import { Input } from "../components/input";
import { Button } from "../components/Button";
import {Link} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import { useState } from "react";

export default function SignUp(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handledSignIn(){
        if (password != confirmPassword){
            alert("As senhas são diferentes")
            return
        }
        if (email==="" || name==="" || password==="" || confirmPassword===""){
            alert("Preencha todos os campos")
            return
        }
        alert(`Login realizado com sucesso, seja bem-vindo(a), ${name}`)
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
                                    source = {require('@/src/assets/img2.png')}
                                    style={styles.img}
                                />
                                <Text style={styles.title}>Cadastrar</Text>
                                <Text style={styles.subtitle}>Crie sua conta para acessar</Text>
            
                                <View style={styles.form}>
                                    <Input placeholder="Nome" onChangeText={setName}/>
                                    <Input placeholder="Email" keyboardType="email-address" onChangeText={setEmail}/>
                                    <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
                                    <Input placeholder="Confirmar Senha" secureTextEntry/>
                                    <Button label="Cadastrar" onPress={handledSignIn}/>
                                </View>
                                <Text style={styles.footerText}>
                                    Já tem uma conta? {" "}
                                    <Link
                                        href="/"
                                        style={styles.footerLink}
                                    >
                                        Entre aqui.</Link>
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
        backgroundColor: "#fdfdfd"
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