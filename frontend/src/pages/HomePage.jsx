import ProductCard from '../components/ProductCard'
import { useProductStore } from '../store/product'
import { Container, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const {getProducts, products} = useProductStore();
  useEffect(() => {
    getProducts();
  }, [getProducts]);
  //console.log(products);  
  return (
    <Container maxW={"9/12"}>

        <VStack spacing={8}>
            <Text
              fontSize={"30px"}
              fontWeight="bold"
              bgGradient="to-r"
              gradientFrom="cyan.400"
              gradientTo="blue.500"
              bgClip="text"
            >
                Current Products 🚀
            </Text>

            <SimpleGrid
              columns={{ base: 1, md: 2, lg: 3 }}
              w={"full"}
              columnGap={3} rowGap={2}
            >
              {products.map((product) => (
                <ProductCard key={product._id} product={product}/>
              ))}
            </SimpleGrid>

            {products.length === 0 && (
                <Text fontSize='xl' textAlign={"center"} fontWeight="bold" color={'gray.500'}>
                    No Products found 😥{" "}
                    <Link to={"/create"}>
                        <Text as="span" color={"blue.500"} _hover={{ textDecoration: "underline" }} >
                            Create One ?
                        </Text> 
                    </Link>
                </Text>
            )}
        </VStack>

    </Container>
    
  )
}

export default HomePage
