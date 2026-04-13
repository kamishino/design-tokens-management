import { Badge, Box, HStack, Text, VStack } from "@chakra-ui/react";
import { LuDatabase, LuLayoutDashboard } from "react-icons/lu";

export interface ExportProjectEntry {
  key: string;
  client: string;
  brand: string;
  project: string;
  sourceRoot: string;
}

export interface ExportBrandGroup {
  id: string;
  projects: ExportProjectEntry[];
}

export interface ExportClientGroup {
  client: string;
  brands: ExportBrandGroup[];
}

interface ExportTargetSidebarProps {
  projectsByClient: ExportClientGroup[];
  selectedTarget: string;
  onSelectTarget: (target: string) => void;
}

export const ExportTargetSidebar = ({
  projectsByClient,
  selectedTarget,
  onSelectTarget,
}: ExportTargetSidebarProps) => (
  <Box
    w="380px"
    minW="380px"
    flexShrink={0}
    p={6}
    overflowY="auto"
    borderRight="1px solid"
    borderColor="gray.100"
    bg="gray.50/50"
  >
    <VStack align="stretch" gap={6}>
      <VStack align="stretch" gap={2}>
        <Text
          fontSize="10px"
          fontWeight="black"
          color="gray.400"
          textTransform="uppercase"
          letterSpacing="widest"
        >
          Foundational Context
        </Text>
        <Box
          p={4}
          borderRadius="2xl"
          border="1px solid"
          transition="all 0.2s"
          borderColor={selectedTarget === "global" ? "blue.400" : "gray.200"}
          bg={selectedTarget === "global" ? "blue.500" : "white"}
          color={selectedTarget === "global" ? "white" : "inherit"}
          boxShadow={selectedTarget === "global" ? "lg" : "sm"}
          cursor="pointer"
          _hover={{
            transform: "translateY(-1px)",
            boxShadow: "md",
          }}
          onClick={() => onSelectTarget("global")}
        >
          <HStack gap={4}>
            <Box
              p={2.5}
              bg={
                selectedTarget === "global" ? "whiteAlpha.300" : "blue.500"
              }
              color="white"
              borderRadius="xl"
            >
              <LuDatabase size={18} />
            </Box>
            <VStack align="start" gap={0}>
              <Text fontWeight="bold" fontSize="sm">
                Global Foundation
              </Text>
              <Text
                fontSize="xs"
                color={selectedTarget === "global" ? "blue.100" : "gray.500"}
              >
                Core design tokens (standard)
              </Text>
            </VStack>
          </HStack>
        </Box>
      </VStack>

      <VStack align="stretch" gap={4}>
        <Text
          fontSize="10px"
          fontWeight="black"
          color="gray.400"
          textTransform="uppercase"
          letterSpacing="widest"
        >
          Project Contexts
        </Text>
        {projectsByClient.map((clientGroup) => (
          <VStack key={clientGroup.client} align="stretch" gap={3}>
            <Text fontSize="xs" fontWeight="black" color="gray.800" px={1}>
              {clientGroup.client}
            </Text>
            {clientGroup.brands.map((brandGroup) => (
              <VStack
                key={`${clientGroup.client}-${brandGroup.id}`}
                align="stretch"
                gap={2}
              >
                <HStack justify="space-between" px={1}>
                  <Text
                    fontSize="10px"
                    fontWeight="black"
                    color="gray.500"
                    textTransform="uppercase"
                    letterSpacing="wider"
                  >
                    {brandGroup.id}
                  </Text>
                  <Badge colorPalette="gray" variant="outline" fontSize="9px">
                    {brandGroup.projects.length}
                  </Badge>
                </HStack>
                {brandGroup.projects.map((project) => {
                  const isSelected = selectedTarget === project.key;
                  return (
                    <Box
                      key={project.key}
                      p={4}
                      borderRadius="2xl"
                      border="1px solid"
                      transition="all 0.2s"
                      borderColor={isSelected ? "blue.400" : "white"}
                      bg={isSelected ? "blue.500" : "white"}
                      color={isSelected ? "white" : "inherit"}
                      boxShadow={isSelected ? "lg" : "sm"}
                      cursor="pointer"
                      _hover={{
                        transform: "translateY(-1px)",
                        boxShadow: "md",
                      }}
                      onClick={() => onSelectTarget(project.key)}
                    >
                      <HStack gap={4}>
                        <Box
                          p={2.5}
                          bg={isSelected ? "whiteAlpha.300" : "gray.100"}
                          color={isSelected ? "white" : "gray.600"}
                          borderRadius="xl"
                        >
                          <LuLayoutDashboard size={18} />
                        </Box>
                        <VStack align="start" gap={0}>
                          <Text fontWeight="bold" fontSize="sm">
                            {project.project}
                          </Text>
                          <Text
                            fontSize="xs"
                            color={isSelected ? "blue.100" : "gray.500"}
                          >
                            Inherits: {project.client} &gt; {project.brand} &gt;
                            {" "}Global
                          </Text>
                          <Text
                            fontSize="10px"
                            color={isSelected ? "blue.100" : "gray.400"}
                            fontFamily="'Space Mono', monospace"
                          >
                            {project.sourceRoot}
                          </Text>
                        </VStack>
                      </HStack>
                    </Box>
                  );
                })}
              </VStack>
            ))}
          </VStack>
        ))}
      </VStack>
    </VStack>
  </Box>
);
