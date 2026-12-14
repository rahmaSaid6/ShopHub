import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    user:{},
    isLoading:false,
    isSuccess:false,
    isError:false,
};
export const registerUser = createAsyncThunk("users/registerUser",
    async(userData)=>
    {
        try
        {
           const response =  await
           axios.post("http://localhost:3001/registerUser",{
            name:userData.name,
            email:userData.email,
            password:userData.password,
           });
           console.log(response);
           const user = response.data.user;
           return user;
        }
        catch(error)
        {
            const err = error.response?.data?.error || "Registration failed";
            alert(err);
            throw new Error(err);
        }
    }

);

export const login = createAsyncThunk("users/login", async(userData)=>
{
    try
    {
        const response = await 
        axios.post("http://localhost:3001/login",
            {
                email:userData.email,
                password:userData.password,
            });
            const user = response.data.user;
            console.log(response);
            return user;
    }
    catch(error)
    {
        const err = "Invalid Credentials";
        alert(err);
        throw new Error(err);
    }
}
);

export const logout = createAsyncThunk("/users/logout", async () => {
    try {
      const response = await axios.post("http://localhost:3001/logout");
    } catch (error) {}
  });  

export const updateUserProfile = createAsyncThunk("users/updateUserProfile", async (userData, { getState }) => {
    try {
      const response = await axios.put(
        `http://localhost:3001/updateUserProfile/${userData.email}`,
        userData,
        { headers: { "x-user-email": getState().users.user.email } }
      );
      return response.data.user;
    } catch (error) {
      const err = error.response?.data?.error || "Unable to update profile";
      alert(err);
      throw new Error(err);
    }
});

export const userSlice = createSlice(
    {
        name:"users",
        initialState,
        reducers:
        {
            
        },
        extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
            state.isLoading = true;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(registerUser.rejected, (state) => {
            state.isLoading = false;
            })

            .addCase(login.pending, (state) => {
             state.isLoading = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.user = action.payload; 
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(login.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })

            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.user = action.payload;
            })

            .addCase(logout.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(logout.fulfilled, (state) => {
                    state.user = {};
                    state.isLoading = false;
                    state.isSuccess = false;
            })
            .addCase(logout.rejected, (state) => {
                    state.isLoading = false;
                    state.isError = true;
            });
    },

    }
);

export default userSlice.reducer;
