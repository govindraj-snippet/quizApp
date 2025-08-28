import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getServerData } from "../helper/helper";
import * as Action from '../redux/question_reducer';

/** Custom hook to fetch questions from the server and update Redux store */
export const useFetchQestion = () => {
    const dispatch = useDispatch();
    const [getData, setGetData] = useState({
        isLoading: false,
        apiData: [],
        serverError: null
    });

    useEffect(() => {
        const fetchQuestions = async () => {
            setGetData(prev => ({ ...prev, isLoading: true }));

            try {
                
                const dataFromServer = await getServerData(`${process.env.REACT_APP_SERVER_HOSTNAME}/api/questions`);

                
                const firstItem = Array.isArray(dataFromServer) && dataFromServer.length > 0 ? dataFromServer[0] : null;

                if (!firstItem || !firstItem.questions) {
                    throw new Error("No questions available");
                }

                const { questions, answers } = firstItem;

                setGetData(prev => ({ ...prev, isLoading: false, apiData: questions }));

                
                dispatch(Action.startExamAction({ question: questions, answers }));
            } catch (error) {
                setGetData(prev => ({
                    ...prev,
                    isLoading: false,
                    serverError: error.message || "Unknown error occurred"
                }));
            }
        };

        fetchQuestions();
    }, [dispatch]);

    return [getData, setGetData];
};


export const MoveNextQuestion = () => async (dispatch) => {
    try {
        dispatch(Action.moveNextAction());
    } catch (error) {
        console.log(error.message || error);
    }
};


export const MovePrevQuestion = () => async (dispatch) => {
    try {
        dispatch(Action.movePrevAction());
    } catch (error) {
        console.log(error.message || error);
    }
};
