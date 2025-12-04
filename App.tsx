import { Groups } from "@screens/Groups";
import { ThemeProvider } from "styled-components/native"; 
import theme from "src/theme";
import  Constants  from 'expo-constants'

import { 
  Roboto_400Regular, 
  Roboto_700Bold, 
  useFonts 
} from "@expo-google-fonts/roboto";


const containerStyle = {
  flex: 1,
  backgroundcolor: theme.COLORS.GRAY_600,

  paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 12
}

import {  Platform, StatusBar, View } from "react-native";
import { Loading } from "@components/Loading";
import { Players } from "@screens/Players";
import { NewGroup } from "@screens/NewGroup";


export default function App() {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular, 
    Roboto_700Bold
  });

  return (
    
    <ThemeProvider theme={theme}>
 
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />


  <View>
      /{fontsLoaded ? <Groups /> : <Loading />} 
      {fontsLoaded ? <NewGroup /> : <Loading />}
      {fontsLoaded ? <Players /> : <Loading />}
</View>
    </ThemeProvider>
    
  );
}
