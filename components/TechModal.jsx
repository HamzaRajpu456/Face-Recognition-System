import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Card,
  CardBody,
} from "@nextui-org/react";
import { motion } from "framer-motion";
export default function TechModal({ tech }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <>
      <motion.div
        onPress={onOpen}
        role="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        variants={itemVariants}
        className="m-2"
      >
        <Button className="w-40 h-40" color="primary" onPress={onOpen}>
          {tech.name}
        </Button>
      </motion.div>
      <Modal
        backdrop="opaque"
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        classNames={{
          backdrop:
            "bg-gradient-to-t from-zinc-900 to-zinc-900/10 backdrop-opacity-20",
        }}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {tech.name}
              </ModalHeader>
              <ModalBody>
                <p>{tech.description}</p>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

// "use client";
// import React from "react";
// import {
//   Modal,
//   ModalContent,
//   ModalHeader,
//   ModalBody,
//   ModalFooter,
//   Button,
//   useDisclosure,
//   Card,
//   CardBody,
// } from "@nextui-org/react";
// import { motion } from "framer-motion";

// export default function TechModal({ tech, index }) {
//   const { isOpen, onPress, onOpen, onClose } = useDisclosure();
//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0 },
//   };

//   return (
//     <>
{
  /* <motion.div
        onPress={onOpen}
        role="button"
        key={index}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        variants={itemVariants}
        className="m-2"
      >
        <Card isHoverable isPressable variant="bordered" className="w-40 h-40">
          <CardBody className="flex flex-col items-center justify-center h-full">
            <h3 className="text-lg text-center font-semibold mt-2">
              {tech.name}
            </h3>
          </CardBody>
        </Card>
      </motion.div> */
}
{
  /* <Button onPress={onOpen}>Open</Button>
      <Modal
        backdrop="opaque"
        open={isOpen}
        onClose={onClose}
        classNames={{
          backdrop:
            "bg-gradient-to-t from-zinc-900 to-zinc-900/10 backdrop-opacity-20",
        }}
      >
        <ModalContent>
          <>
            <ModalHeader className="flex flex-col gap-1">
              {tech.name}
            </ModalHeader>
            <ModalBody>
              <p>{tech.description}</p>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onClick={onClose}>
                Close
              </Button>
              <Button color="primary" onClick={onClose}>
                Action
              </Button>
            </ModalFooter>
          </>
        </ModalContent>
      </Modal>
    </>
  );
} */
}
