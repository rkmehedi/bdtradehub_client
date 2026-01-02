import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";

const useAdmin = () => {
    const { user, loading } = useContext(AuthContext);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isAdminLoading, setIsAdminLoading] = useState(true);

    useEffect(() => {
        if (user?.email && !loading) {
            fetch(`http://localhost:5000/api/users/${user.email}`)
                .then(res => res.json())
                .then(data => {
                    // চেক করছি ডাটাবেসে role 'admin' কিনা
                    setIsAdmin(data?.role === 'admin');
                    setIsAdminLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setIsAdminLoading(false);
                });
        }
    }, [user, loading]);

    return [isAdmin, isAdminLoading];
};

export default useAdmin;