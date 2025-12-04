
import { Container, Message } from "./styles";


type Props = {
    message: string

}

export function ListEmpty({message} : Props) {
    return (
        <Container>
            <Message> Nenhum grupo cadastrado ainda </Message>
        </Container>
    )
}