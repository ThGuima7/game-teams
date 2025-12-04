import { TouchableOpacityProps } from "react-native";
import { Container } from "./styles";
import { IconProps } from "phosphor-react-native";
import { useTheme } from "styled-components/native";

type Props = TouchableOpacityProps & {
    icon: React.ComponentType<IconProps>;
    type?: 'PRIMARY' | 'SECONDARY';
}

export function ButtonIcon({ icon: Icon, type = 'PRIMARY', ...rest }: Props){
    const { COLORS } = useTheme();

    return (
        <Container {...rest}>
            <Icon 
                size={24} 
                color={type === 'PRIMARY' ? COLORS.GRAY_700 : COLORS.RED} 
            />
        </Container>
    );
}
