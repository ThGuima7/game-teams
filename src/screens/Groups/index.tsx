import { Header } from "@components/Header";
import { Container , Title} from "./styles";
import { Highlight } from "@components/Highlight";
import { GroupCard } from "@components/GroupCard";
import { useState } from "react";
import { FlatList } from "react-native";
import { ListEmpty } from "@components/ListEmpty";
import { Button } from "@components/Button";



export function Groups() {

    const [groups, setGroups] = useState([])

    return(
        <Container>
            <Header />
            <Highlight title="Turmas" subTitle="Jogue com a sua turma"/>

            <FlatList
            data={groups}
            keyExtractor={item => item}
            renderItem={({item}) => (

            <GroupCard title={item}/>
                
    )}
    ListEmptyComponent={() => (
        <ListEmpty message="Cadastre a Primeira Turma"/>
    )}
            />
            

            <Button title="Criar Nova Turma"/>

        </Container>
    )
}