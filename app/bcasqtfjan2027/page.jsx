"use client";
import { useEffect, useState } from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import SalesContactList from "@/components/sections/SalesContactList";
import data from "@/components/sections/SalesContactList/contact_list.json";
import BackButton from "@/components/common/BackButton";
import { usePathname } from "next/navigation";

const ContactByTitle = () => {
  const pathname = usePathname();
  const split = pathname.split("/");
  const slug = decodeURIComponent(split[2]);

  const [results, setResults] = useState([]);

  useEffect(() => {
    const flyData = data.contact.filter((item) => item.slug === "fly");

    setResults(flyData);
  }, [slug]);

  return (
    <Box
      w={"100%"}
      minH={"100vh"}
      backgroundColor={"brown"}
      backgroundImage={"/static/images/backg.jpg"}
      pt={10}
    >
      <Flex alignItems="center" justifyContent="center" position="relative">
        <BackButton />
        <Image
          src={"/static/images/uniskai_header.png"}
          width={192}
          height={68}
          alt="logo"
        />
      </Flex>
      <Flex
        color="Beige"
        flexDirection="column"
        px={{ base: 10, sm: 16 }}
        py={10}
        mt={15}
      >
        <Text
          fontSize={{ base: "2xl", sm: "3xl" }}
          mb={6}
          letterSpacing={"5px"}
          textAlign={"center"}
        >
          CONTACT US
        </Text>
        {results.length > 0 && <SalesContactList results={results} />}
        {/* <Footer /> */}
      </Flex>
    </Box>
  );
};

export default ContactByTitle;
