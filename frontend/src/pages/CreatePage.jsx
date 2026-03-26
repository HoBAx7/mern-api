import { useProductStore } from '../store/product'
import { useColorModeValue } from '../components/ui/color-mode'
import { Container, Heading, Input, VStack, Box, Button, Toast } from '@chakra-ui/react'
import React, { useState } from 'react'
import { toaster } from "../components/ui/toaster"

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState ({
    name: "",
    price: "",
    image: ""
  })  
  const {createProduct} = useProductStore();
  const handleAddProduct = async() => {
    const {success, message} = await createProduct(newProduct);
    if(!success){
        toaster.create({
          title: "Error Svaing Product",
          description: message,
          type: "error",
          duration: 5000,
          closable: true
        })
    }else{
        toaster.create({
          title: "Product Saved Successfully",  
          description: message,
          type: "success",
          duration: 5000,
          closable: true,
        })
    }
    setNewProduct({name:"", price:"", image:""});
  }

  return (
    <Container maxW={"md"}>

        <VStack spacing={8} py={2}>
            <Heading as={"h2"} size={"2xl"} textAlign={"center"} mb={8} color={useColorModeValue("blue.500","blue.100")}>
                Create New Product
            </Heading>

            <Box w={"full"} bg={useColorModeValue("white","gray.800")} p={6} rounded={"lg"} shadow={"md"}>
                <VStack spaceY={8}>
                    <Input 
                      outline={"1px solid rgb(197, 197, 206)"}
                      placeholder='Product Name'
                      name='name' value={newProduct.name}
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    />
                    <Input 
                      outline={"1px solid rgb(197, 197, 206)"}
                      placeholder='Product Price'
                      name='price' value={newProduct.price}
                      onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    />
                    <Input 
                      outline={"1px solid rgb(197, 197, 206)"}
                      placeholder='Image URL'   
                      name='image' value={newProduct.image}
                      onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    />
                    <Button colorScheme='blue' onClick={handleAddProduct} w={'full'} bgGradient="to-r" gradientFrom="cyan.400" gradientTo="blue.500">
                        Add Product
                    </Button>
                </VStack>
            </Box>
        </VStack>

    </Container>
  )
}

export default CreatePage
