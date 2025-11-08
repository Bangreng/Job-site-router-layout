import { Box, Center, Text } from "@mantine/core"


export default function AboutPage(){
    return(
        <Center>
            <Box w={658} h={143} bg='white' mt={72} p={32} style={{ borderRadius: 12 }}>
                <h2>Курбатов Павел</h2>
                <Text>Привет! Я - Frontend-разработчик. Пишу приложения на React + TypeScript + Redux Toolkit.</Text>
            </Box>
        </Center>
    )
}