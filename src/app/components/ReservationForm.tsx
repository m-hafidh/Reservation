import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import React, { useState } from "react";

//Typer nos données
type ReservationFormValues = {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  numPeople: number;
  reservationDate: string;
  arrivalTime: string;
};

//Creeons une focntion pour valider les champs
const validationShema = Yup.object().shape({
  firstname: Yup.string().required("le prenom est requis"),
  lastname: Yup.string().required("le nom est requis"),
  email: Yup.string()
    .email("Format E-mail invalide")
    .required("l'email est requis"),
  phone: Yup.string().required("le téléphone est requis"),
  numPeople: Yup.number()
    .positive("le nombre doit etre positive")
    .integer("Le nombre doit etre un nombre entier")
    .required("Le nombre de personne est requis"),
  reservationDate: Yup.string().required("La date d'arriver   est requis"),
  arrivalTime: Yup.string().required("L'heure d'arriver  est requis"),
});

export default function ReservationForm() {
  //   const [firstname, setFirstname] = useState("");
  //   const [lastname, setLastname] = useState("");
  //   const [email, setEmail] = useState("");
  //   const [telephone, setTelephone] = useState("");
  //   const [personne, setPersonne] = useState("");
  //   const [dateReservation, setDateReservation] = useState("");
  //   const [heure, setHeure] = useState("");

  // const sendData = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   console.log(
  //     firstname,
  //     lastname,
  //     email,
  //     telephone,
  //     personne,
  //     dateReservation,
  //     heure
  //   );
  // };

  // on va utiliser le reactform pour valider le chema
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: yupResolver(validationShema),
  });

  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = async (data: ReservationFormValues) => {
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        // body: JSON.parse(data),
      });
      //Verifier d'abord si la réponse est vide

      // const text = await response.text();
      // let result;
      // try {
      //   result = text ? JSON.parse(text) : {};
      // } catch (parseError) {
      //   console.error("Failed to parse JSON:", parseError);
      //   throw new Error("Invalid JSON response from server");
      // }
      const result = await response.json();

      // on utilise une condition pour verifier la soumisson de la reservation
      if (response.ok) {
        setMessage("Votre réservation a été enregistré avec succes");
        reset();
        //setMessage("");
      } else {
        setMessage(
          result.error || "Une erreur est survenue lors de la réservation"
        );
      }
    } catch (error) {
      console.error("Submission error:", error);
      setMessage("Une erreur est survenue lors de la reservation");
    }
    console.table(data);
  };

  return (
    <form className="w-full p-6" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-4xl mb-4 uppercase font-black">Réservations</h2>
      {message && (
        <p className=" text-green-500 bg-green-100 p-3 rounded-md mb-4">
          {" "}
          {message}
        </p>
      )}

      <div className="mb-4">
        <label
          htmlFor="firsstname"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Prénom
        </label>
        <input
          {...register("firstname")}
          // onChange={(e) => setFirstname(e.target.value)}
          type="text"
          // value={firstname}
          id="firstname"
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        />
        {errors.firstname && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.firstname.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="lastname"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Nom
        </label>
        <input
          {...register("lastname")}
          // onChange={(e) => setLastname(e.target.value)}
          type="text"
          // value={lastname}
          id="lastname"
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        />
        {errors.lastname && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.lastname.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="email"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          E-mail
        </label>
        <input
          {...register("email")}
          // onChange={(e) => setEmail(e.target.value)}
          type="email"
          // value={email}
          id="email"
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        />
        {errors.email && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="phone"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Téléphone
        </label>
        <input
          {...register("phone")}
          // onChange={(e) => setTelephone(e.target.value)}
          type="tel"
          // value={telephone}
          id="phone"
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        />
        {errors.phone && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="numPeople"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Nombre de personnes
        </label>
        <input
          {...register("numPeople")}
          // onChange={(e) => setPersonne(e.target.value)}
          type="number"
          // value={personne}
          id="numPeople"
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        />
        {errors.numPeople && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.numPeople.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="reservationDate"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Date de réservation
        </label>
        <input
          {...register("reservationDate")}
          // onChange={(e) => setDateReservation(e.target.value)}
          type="date"
          id="reservationDate"
          // value={dateReservation}
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        />
        {errors.reservationDate && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.reservationDate.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="arrivalTime"
          className="block text-gray-700 text-sm font-bold mb-2"
        >
          Heure
        </label>
        <select
          {...register("arrivalTime")}
          // onChange={(e) => setHeure(e.target.value)}
          id="arrivalTime"
          // value={heure}
          // onChange={heure}
          className="shadow-md border rounded-md w-full py-2 px-3 text-gray-700"
        >
          <option value="">Sélectionner une heure</option>
          {[
            "12:00",
            "12:30",
            "13:00",
            "13:30",
            "14:00",
            "14:30",
            "15:00",
            "15:30",
            "16:00",
            "16:30",
            "17:00",
            "17:30",
            "18:00",
            "18:30",
            "19:00",
            "19:30",
            "20:00",
            "20:30",
            "21:00",
          ].map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.arrivalTime && (
          <p className=" text-red-500 bg-red-100 p-3 rounded-md my-2">
            {errors.arrivalTime.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-md focus:outline-none"
      >
        Réserver
      </button>
    </form>
  );
}
