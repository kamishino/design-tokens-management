import { Box, type BoxProps } from "@chakra-ui/react";

export const CardRoot = (props: BoxProps) => {
  return (
    <Box
      borderRadius="md"
      borderWidth="1px"
      borderColor="border"
      bg="bg.panel"
      color="fg"
      boxShadow="sm"
      overflow="hidden"
      {...props}
    />
  );
};

export const CardHeader = (props: BoxProps) => {
  return <Box p="6" {...props} />;
};

export const CardBody = (props: BoxProps) => {
  return <Box p="6" {...props} />;
};

export const CardFooter = (props: BoxProps) => {
  return <Box p="6" pt="0" {...props} />;
};

export const CardTitle = (props: BoxProps) => {
  return <Box textStyle="lg" fontWeight="semibold" {...props} />;
};

export const CardDescription = (props: BoxProps) => {
  return <Box textStyle="sm" color="fg.muted" {...props} />;
};
