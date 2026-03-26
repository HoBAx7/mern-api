import { Button, Container, Flex, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { CiSquarePlus } from "react-icons/ci";  
import { IoSunnyOutline } from "react-icons/io5";
import { FaMoon } from "react-icons/fa";
import { useColorMode, useColorModeValue } from './ui/color-mode';



const Navbar = () => {
  const { toggleColorMode, colorMode } = useColorMode();

  return (
    <Container maxW={"1140px"} px={4} bg={useColorModeValue("gray.100", "gray.900")}>

      <Flex 
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={ {base:"column", sm:"row"} }
      >

        <Text
          fontSize={{ base: "22px", sm: "28px" }}
          fontWeight="bold"
          textTransform="uppercase"
          textAlign="center"
          bgGradient="to-r"
          gradientFrom="cyan.400"
          gradientTo="blue.500"
          _hover={{ bgGradient:"to-r", gradientFrom:"cyan.300", gradientTo:"blue.400" }}
          bgClip="text"
        >
          <Link to={"/"}>product store 🛒</Link>
        </Text>

        <HStack
          spacing="2"
          alignItems={"center"}
        >
          <Link to={"/create"}>
            <Button   color="blue.500" bg={"transparent"} fontWeight="bold" size={40} >
              <CiSquarePlus size={40}/>
            </Button>
          </Link>
          
          <Button onClick={toggleColorMode} bg={"transparent"} fontWeight="bold" size={40} color={useColorModeValue("yellow.400", "yellow.300")}>
            {colorMode === "light" ? <FaMoon size={30}/>: <IoSunnyOutline size={30}/>}
          </Button>

        </HStack>

      </Flex>

    </Container>
  )
}

export default Navbar
