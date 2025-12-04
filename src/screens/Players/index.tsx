import { Header } from "@components/Header";
import { Container, Form, HeaderList, NumberOfPlayers } from "./styles";
import { Highlight } from "@components/Highlight";
import { PlusIcon } from "phosphor-react-native";
import { ButtonIcon } from "@components/ButtonIcon";
import { Input } from "@components/Input";
import { Button, FlatList } from "react-native";
import { Filter } from "@components/Filter";
import { useState } from "react";
import { PlayerCard } from "@components/PlayerCard";
import { ListEmpty } from "@components/ListEmpty";

export function Players(){
    const [team, setTeam] = useState('');
    const [players, setPlayers] = useState([])
    return (
        <Container>
            <Header showBackButton />
            <Highlight 
            title=" Nome da Turma"
            subTitle="Adicione a galera e separe os times"
            />
            <Form>
            <Input placeholder="Nome do Participante"/>
            <ButtonIcon icon={PlusIcon} />
            </Form>

            <HeaderList>
        <FlatList
        data={[]}
        keyExtractor={item => item}
        renderItem={({item}) => (
            <Filter title={item}
            isActive={item === team}
            onPress = {() => setTeam(item)}
                />
        )}
        horizontal
/>
        <NumberOfPlayers> {players.length} </NumberOfPlayers>
            </HeaderList>


            <FlatList
                data={players}
                keyExtractor={item => item}
                renderItem={({item}) => (
                    <PlayerCard name ={item}/>
                )}

                ListEmptyComponent={() => (
                    <ListEmpty message="Não há pessoas no time" />
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                {paddingBottom:150}
                ]}

                />


                <Button title="Remover Turma" />
        </Container>
    )
}