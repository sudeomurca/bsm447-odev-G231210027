import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native'; // tum nav sarar her sey icinde
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // alt sekme cubugunu yapar
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // ekranlari stack yapar
import { Ionicons } from '@expo/vector-icons';

// ekranlarin dosya yollari
import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

// navigatorleri olusturma
const Tab = createBottomTabNavigator(); //Tab.Navigator veya Tab.Screen gibi kullanim icin
const Stack = createNativeStackNavigator();

// Alt sekmeler
function Sekmeler() {
  return ( // alt sekme cubugu ekran parcalari 
    <Tab.Navigator
      screenOptions={({ route }) => ({ // ayarlanan sekme bilgisini route.name ile ogrenmek icin 
        tabBarIcon: ({ focused, color, size }) => { // her sekme icin secme secili mi, ikon rengi ve boyu
          let iconName; //degisken
          if (route.name === 'Liste') {
            iconName = focused ? 'list' : 'list-outline'; //seciliyse ici dolu degilse bos
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          // secili ikonu ekrana ciz
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#7f0909', //secili sekme rengi
        tabBarInactiveTintColor: 'gray', //secili olmayan sekme rengi
      })}
    >
      {/* alt sekme cubugunda gorunecek sekmeler*/}
      <Tab.Screen name="Liste" component={ListeEkrani} options={{ title: 'Gryffindor' }} /> 
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// export default bu dosyadan disari verilen ana sey bu demek
// index.js  App'i alip telefonda calistirir uyg buradan baslar
// component ekran gosteren her fonk. a denir
export default function App() {
  return (// Stackte sekmeler altta, detay ekrani uste acilir 
    <NavigationContainer>
      <Stack.Navigator> 
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} /> {
        /*yiginin en altinda alt sekmeler sayfasi,
         sekmeler adini false yap zaten tab basligi olan gryfindor yeter stackinkini kullanmiyoruz*/}
        <Stack.Screen name="Detay" component={DetayEkrani} /> {/*uste bincek detay ekrani*/}
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
