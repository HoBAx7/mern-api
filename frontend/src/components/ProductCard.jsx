
import { Box, Heading, HStack, IconButton, Text, Button, CloseButton, Dialog, Portal, VStack, Input } from '@chakra-ui/react'
import React, { useState } from 'react'
import { useColorModeValue } from './ui/color-mode'
import { MdDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { useProductStore } from '../store/product';
import { toaster } from './ui/toaster';


const ProductCard = ({product}) => {
    const [open, setOpen] = useState(false);
    const [ UpdateProduct, setUpdateProduct ] = useState(product);
    const textColor = useColorModeValue("gray.600", "gray.200");
    const bg= useColorModeValue("white", "gray.800");
    const { deleteProduct, editeProduct } = useProductStore();
    

    const handleDeleteProduct = async (pid) => {
        const { success, message } = await deleteProduct(pid);
        if(!success){
            toaster.create({
                title: "Error",
                description: message,
                type: "error",
                duration: 5000,
                closable: true
            });
        }else{
            toaster.create({
                title: "Product Deleted Successfully",
                description: message,
                type: "success",
                duration: 5000,
                closable: true
            });
        }    
    }

    const handleEditeProduct = async (pid, UpdateProduct) => {
        const { success, message } = await editeProduct(pid, UpdateProduct);
        setOpen(false);
        // console.log(`success : ${success}, message : ${message}` );
        if(!success){
            toaster.create({
                title: "OPPS ! SORRY",
                type: "error",
                duration: 5000,
                closable: true
            });
        }else{
            toaster.create({
                title: "✅ Product Updated Successfully",
                type: "success",
                duration: 5000,
                closable: true
            });
        }
    }
  return (
    <Box
     h={"sm"}
     shadow="lg"
     rounded="lg"
     overflow="hidden"
     transition="all 0.3"
     _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
     bg={bg}
    >
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "60%", objectFit: "cover" }} />

        <Box p={4}>
            <Heading as="h4" size="md" mb={3}>
                {product.name}
            </Heading>

            <Text fontWeight="bold" fontSize='lg' color={textColor} mb={3}>
                ${product.price}
            </Text>

            <HStack spacing={2}>
                <IconButton colorPalette={'red'} rounded={'full'} onClick={ () => handleDeleteProduct(product._id) }>
                    <MdDeleteOutline />
                </IconButton>
                {/* ---------------/ DIALOG /------------------- */}
                <Dialog.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
                    <Dialog.Trigger asChild>
                        <IconButton onClick={() => setOpen(true)} aria-label="Search database" colorPalette={'teal'} rounded={'full'}>
                            <FaRegEdit />
                        </IconButton>
                    </Dialog.Trigger>
                    <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner>
                            <Dialog.Content>
                                <Dialog.Header>
                                    <Dialog.Title color={textColor}>Edite Product</Dialog.Title>
                                </Dialog.Header>
                                <Dialog.Body>
                                    <VStack spaceY={8}>
                                        <Input 
                                            outline={"1px solid rgb(197, 197, 206)"}
                                            name='name' value={UpdateProduct.name}
                                            onChange={(e)=> setUpdateProduct({...UpdateProduct, name: e.target.value})}
                                        />
                                        <Input 
                                            outline={"1px solid rgb(197, 197, 206)"}
                                            name='price' value={UpdateProduct.price}
                                            onChange={(e)=> setUpdateProduct({...UpdateProduct, price: e.target.value})}
                                        />
                                        <Input 
                                            outline={"1px solid rgb(197, 197, 206)"}
                                            name='image' value={UpdateProduct.image}
                                            onChange={(e)=> setUpdateProduct({...UpdateProduct, image: e.target.value})}
                                        />
                                    </VStack>
                                </Dialog.Body>
                                <Dialog.Footer>
                                    <Dialog.ActionTrigger asChild>
                                        <Button variant="outline">Cancel</Button>
                                    </Dialog.ActionTrigger>
                                    <Dialog.ActionTrigger asChild>
                                        <Button 
                                         bgGradient="to-r" 
                                         gradientFrom="cyan.400" 
                                         gradientTo="blue.500"
                                         onClick={() => handleEditeProduct(UpdateProduct._id, UpdateProduct)}
                                        >
                                            Save
                                        </Button>
                                    </Dialog.ActionTrigger>    
                                </Dialog.Footer>
                                <Dialog.CloseTrigger asChild>
                                    <CloseButton size="sm" />
                                </Dialog.CloseTrigger>
                            </Dialog.Content>
                        </Dialog.Positioner>
                    </Portal>
                </Dialog.Root>
                {/* ---------------/ DIALOG-END /------------------- */}
            </HStack>
        </Box>
    </Box>

        
  )
}

export default ProductCard
