import { jwtDecode } from "jwt-decode";


interface Role {
    _id: string;
    code: string;
}

interface DecodedToken {
    role: Role; 
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    profilePicUrl: string;
}


const decodeTokenAndGetRole = (token: string): string => {
    try {
        const decoded: DecodedToken = jwtDecode<DecodedToken>(token);
        return decoded.role.code; // Return the role code, not the entire role object
    } catch (error) {
        console.error("Failed to decode token or find role:", error);
        return 'USER'; // Default role if not found or on failure
    }
};

const getUserIdFromToken = (token: string): string => {
    try {
        const decoded: DecodedToken = jwtDecode<DecodedToken>(token);
        return decoded.id || '';
    } catch (error) {
        console.error("Failed to decode token or find user ID:", error);
        return ''; 
    }
};

const getUserFullNameFromToken = (token: string): { firstname: string, lastname: string } => {
    
    try {
        const decoded: DecodedToken = jwtDecode<DecodedToken>(token);
        console.log("decode token:", decoded)
        return {
            firstname: decoded.firstname,
            lastname: decoded.lastname
        };
    } catch (error) {
        console.error("Failed to decode token or find name details:", error);
        return { firstname: '', lastname: '' }; 
    }
};



export { decodeTokenAndGetRole, getUserIdFromToken, getUserFullNameFromToken };
