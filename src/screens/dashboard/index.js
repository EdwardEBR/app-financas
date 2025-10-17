import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import theme from '../../global/styles/theme';
 
export default function Dashboard() {
  return (
    <View style={estilos.Container}>
      <View style={estilos.Header}>
        <View style={estilos.UserWrapper}>
          <View style={estilos.UserInfo}>
            <Image
              style={estilos.Photo}
              source={{ uri: 'https://randomuser.me/api/portraits/men/6.jpg' }}
            />
            <View style={estilos.User}>
              <Text style={estilos.UserGreeting}>Olá</Text>
              <Text style={estilos.UserName}>Caio Malheiros</Text>
            </View>
          </View>
          <TouchableOpacity>
            <MaterialIcons name="power" size={24} color={theme.colors.secondary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
 
const estilos = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  Header: {
    width: '100%',
    height: '40%',
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  UserWrapper: {
    width: '100%',
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 70,
  },
  UserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  Photo: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  User: {
    marginLeft: 20,
  },
  UserGreeting: {
    color: theme.colors.shape,
    fontSize: 18,
  },
  UserName: {
    color: theme.colors.shape,
    fontSize: 18,
  },
});
 
 