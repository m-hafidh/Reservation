import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import nodemailer from "nodemailer";
import { ReactElement } from "react";
import { render } from "@react-email/render";
import EmailTemplate from "@/app/components/EmailTemplate";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    //on recupere nos données pour qu'on puisse les envoyer dans notre DB
    const {
      firstname,
      lastname,
      email,
      phone,
      numPeople,
      reservationDate,
      arrivalTime,
    } = data;
    // const reservation = await prisma.reservation.create({
    const reservation = await prisma.reservation.create({
      data: {
        firstname: data.firstname,
        lastname: data.lastname,
        email: data.email,
        phone: data.phone,
        numPeople: data.numPeople,
        reservationDate: new Date(data.reservationDate), //On formate la date
        arrivalTime: data.arrivalTime,
      },
    });

    //Configurer le transport de nodeMailer pour les emails
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Generer le html de l'email
    const emailHtml = await render(
      EmailTemplate({
        firstname,
        lastname,
        email,
        phone,
        numPeople,
        reservationDate,
        arrivalTime,
      }) as ReactElement
    );
    //Envoyer notre email
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Confirmation de réservation",
      html: emailHtml,
    });
    return NextResponse.json(
      { message: "Reservation effectuée avec succées", reservation },
      { status: 201 }
    );
  } catch (error) {
    console.error(error || "Une erreur API route est survenue");
    return NextResponse.json(
      { error: "Une erreur est surevenue" },
      { status: 500 }
    );
  }
}
