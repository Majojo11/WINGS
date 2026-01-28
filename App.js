import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    //Componer el scroll
    //Agregar card en el texto para formato en textBody 
    // Agregar divider entre el subtitulo y la imagen
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.textTitle}>W I N G S</Text>
        <Text style={styles.subtitle}>BTS · 2016</Text>
        <View style={styles.divider} />
        <Image source={require('./assets/wings.png')} style={styles.image}/>
        <Text style={styles.mainquote}>
          “Aunque me duela, muéstrame el camino.”
        </Text>
        <View style={styles.card}>
          <Text style={styles.textBody}>
            Es un álbum inspirado en uno de mis libros favoritos “Demian” de Hermann Hesse, desarrolla una historia sobre el crecimiento personal a través del conflicto interno. Desde Intro: Boy Meets Evil, el álbum introduce la tentación como el inicio de la caída, mostrando cómo el deseo y la ambición abren la puerta a la pérdida de la inocencia. La idea continúa en Blood Sweat & Tears, donde se expresa la entrega total a aquello que atrae, aun sabiendo que puede traer dolor.
          </Text>
          <Text style={styles.textBody}>
            A lo largo del álbum, cada canción representa una etapa distinta de este proceso. En Begin se muestra el despertar del “yo” a través de los otros; Lie y Stigma reflejan la culpa, el miedo y la lucha contra la parte oscura de uno mismo; First Love y Mama exploran los vínculos emocionales que moldean la identidad; Reflection expone la soledad y la confusión interna, mientras que Awake representa la conciencia de las propias limitaciones y la aceptación de no poder alcanzar la perfección.
          </Text>
          <Text style={styles.textBody}>
            Después cambia de concepto hacia una comprensión más madura y más personal de los miembros, como en Am I Wrong y BTS Cypher Pt.4, donde surge la rebeldía y la afirmación del propio pensamiento; en 21st Century Girl se promueve la confianza y el amor propio, y en Two! Three! se cierra el viaje como una promesa de seguir adelante juntos, aceptando las heridas del pasado como parte del crecimiento.
          </Text>
          <Text style={styles.textBody}>
            BTS representa esta narrativa a través de imágenes simbólicas presentes en las letras y los videoclips: espacios que sugieren caída y encierro, miradas que enfrentan al yo interior, contrastes entre luz y sombra y gestos de transformación constante. Estos elementos refuerzan la idea de que crecer implica romperse, cuestionarse y reconstruirse, entendiendo que el verdadero autodescubrimiento nace al aceptar todas las partes de uno mismo, incluso aquellas que duelen.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: '#0E0E0E',
    paddingBottom: 80,
  },

  container: {
    alignItems: 'center',
    paddingTop: 90,
  },

  textTitle: {
    color: '#F5F5F5',
    fontSize: 50,
    fontWeight: '200',
    letterSpacing: 4,
    marginBottom: 30,
  },
subtitle: {
  color: '#6e6e6e',
  fontSize: 12,
  letterSpacing: 3,
  marginBottom: 25,
},
  divider: {
    width: 120,
    height: 2,
    backgroundColor: '#c38d18',
    marginBottom: 30,
  },
  image: {
    width: 240,
    height: 240,
    resizeMode: 'contain',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },

  mainquote: {
    color: '#c38d18', // no se si me gusta
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 40,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.06)', //no se porque no me funciona en HEX
    borderRadius: 25,
    paddingVertical: 30,
    paddingHorizontal: 25,
    marginHorizontal: 25,
  },

  textBody: {
    color: '#BFBFBF',
    fontSize: 13,
    textAlign: 'justify',
    lineHeight: 22,
    marginBottom: 18,
  },
});