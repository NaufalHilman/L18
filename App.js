import React, { useEffect, useState } from "react";
import { FlatList, Image, StatusBar, Text, TextInput, View } from "react-native";

let originalData = [];

const App = () => {
    const [mydata, setMydata] = useState([]);
    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        const myurl = "https://onlinestreetwearappwebservice.onrender.com/allclothing";

        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMydata(myJson);
                originalData = myJson;
            });
    }, []);

    const FilterData = (text) => {
        setSearchText(text);

        if (text !== "") {
            const lowerText = text.toLowerCase();

            let myFilteredData = originalData.filter((item) => {
                const name = (item.clothing_name ?? "").toLowerCase();
                return name.includes(lowerText);
            });

            setMydata(myFilteredData);
        } else {
            setMydata(originalData);
        }
    };

    const renderItem = ({ item }) => {
        return (
            <View style={styles.card}>
                <Image source={{ uri: item.clothing_pic }} style={styles.image} />

                <View style={styles.cardText}>
                    <Text style={styles.title}>{item.clothing_name}</Text>
                    <Text style={styles.meta}>ID: {item.id}</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.screen}>
            <StatusBar />

            <Text style={styles.header}>Streetwear Catalog</Text>

            <Text style={styles.label}>Search</Text>
            <TextInput
                value={searchText}
                placeholder="Get your drip on..."
                placeholderTextColor="#8a8a8a"
                style={styles.search}
                onChangeText={(text) => {
                    FilterData(text);
                }}
            />

            <FlatList
                data={mydata}
                renderItem={renderItem}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const styles = {
    screen: {
        flex: 1,
        backgroundColor: "#0b0b0f",
        paddingTop: 40,
        paddingHorizontal: 16,
    },
    header: {
        color: "#f2f2f2",
        fontSize: 22,
        fontWeight: "700",
        letterSpacing: 0.5,
        marginBottom: 12,
    },
    label: {
        color: "#cfcfcf",
        marginBottom: 8,
        fontSize: 14,
    },
    search: {
        borderWidth: 1,
        borderColor: "#2a2a33",
        backgroundColor: "#14141b",
        color: "#f2f2f2",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
        marginBottom: 16,
    },
    list: {
        paddingBottom: 24,
    },
    card: {
        flexDirection: "row",
        borderWidth: 1,
        borderColor: "#2a2a33",
        backgroundColor: "#12121a",
        borderRadius: 14,
        padding: 12,
        marginBottom: 12,
    },
    image: {
        width: 84,
        height: 84,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#2a2a33",
        backgroundColor: "#0b0b0f",
    },
    cardText: {
        flex: 1,
        marginLeft: 12,
        justifyContent: "center",
    },
    title: {
        color: "#f2f2f2",
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 4,
    },
    meta: {
        color: "#b9b9b9",
        fontSize: 13,
    },
};

export default App;
