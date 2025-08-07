import * as React from "react";
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Heading,
  Text,
} from "@react-email/components";

interface EmailTemplateProps {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  numPeople: number;
  reservationDate: string;
  arrivalTime: string;
}
//Construire notre email
 const EmailTemplate: React.FC<EmailTemplateProps> = ({
  firstname,
  lastname,
  email,
  phone,
  numPeople,
  reservationDate,
  arrivalTime,
}) => {
  return (
    <>
      <Html>
        <Head />
        <Preview>Confirmation de reservation</Preview>
        <Body className="bg-white text-gray-900">
          <Container className="bg-white rounded-lg shadow-md p-6">
            <Heading> Nouvelle réservation</Heading>
            <Text>
              {" "}
              Bonjour {firstname} {lastname}
            </Text>
            <Text>Voici les details e votre réservation</Text>
            <Text>
              {" "}
              Nom :{firstname} {lastname}
            </Text>
            <Text> E-mail: {email}</Text>
            <Text> Téléphone: {phone}</Text>
            <Text> Nombre de prsonne: {numPeople}</Text>
            <Text> Date de reservation :{reservationDate}</Text>
            <Text> Heure: {arrivalTime}</Text>
          </Container>
        </Body>
      </Html>
    </>
  );
};
export default EmailTemplate
