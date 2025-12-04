import { Header } from "@components/Header";
import { Container, Content } from "./styles";
import { Icon } from "@components/GroupCard/styles";
import { Highlight } from "@components/Highlight";
import { Button } from "@components/Button";
import { Input } from "@components/Input";




export function NewGroup(){

    
    return (
        <Container>

            <Header showBackButton/>
            <Content>
                <Icon/> 
                <Highlight
                title="Nova Turma"
                subTitle="Crie uma turma para adicionar pessoas"
                />

                <Input placeholder="Cadastre uma Turma" />

                <Button title="Criar" style={{marginTop: 15}}/>
            </Content>

        </Container>
    )
}