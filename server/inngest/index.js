import { Inngest } from "inngest";
import { Prisma } from "../config/prisma/index.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "project-management" });


const syncUserCreation = inngest.createFunction(
  { id: "Sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event, }) => {
        const{data} = event
    await Prisma.user.create({
      data: {
        id: data.id, 
        email: data?.email_addresses[0]?.email_address,
        name: data?.first_name + " " + data.last_name,
        image: data?.profile_image_url,
      },
    });    
  }
);

//inngest functions to delete user from database

const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-from-clerk" },
  { event: "clerk/user.deleted" },
  async ({ event, }) => {
        const{data} = event
    await Prisma.user.create({
      where: {
        id: data.id,
      },
    });    
  }
);

//inngest functions to update user data in database

const syncUserUpdation = inngest.createFunction(
  { id: "update-user-from-clerk" },
  { event: "clerk/user.updated" },
  async ({ event, }) => {
        const{data} = event
    await Prisma.user.update({
        where: {
            id: data.id,
        },
      data: {
        id: data.id, 
        email: data?.email_addresses[0]?.email_address,
        name: data?.first_name + " " + data.last_name,
        image: data?.profile_image_url,
      },
    });    
  }
);






// Create an empty array where we'll export future Inngest functions
export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation
];