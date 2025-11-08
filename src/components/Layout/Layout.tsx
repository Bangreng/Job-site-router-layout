import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import { Box } from "@mantine/core";
import Header from "../Header/Header";
import SearchComponent from "../Search/SearchComponent";
import { useTypedDispatch, useTypedSelector } from "../../hooks/redux";
import { setSearchText } from "../../store/reducer/JobSlice";
import styles from './Layout.module.scss'

export default function Layout(){

    const filters = useTypedSelector((state) => state.jobs.filters);
    const dispatch = useTypedDispatch();
    const [searchParams, setSearchParams] = useSearchParams();

    const location = useLocation();

    const path = location.pathname;
    const isVacanciesPage = path === '/vacancies/moscow' || path === '/vacancies/petersburg';

    const updateSearchParams = (updates: { searchText?: string }) => {
    const newSearchParams = new URLSearchParams(searchParams);

    if (updates.searchText !== undefined) {
      if (updates.searchText) {
        newSearchParams.set('search', updates.searchText);
      } else {
        newSearchParams.delete('search');
      }
      newSearchParams.delete('page')
    }

    setSearchParams(newSearchParams);
  };

    return(
        <>
            <Header />
            {isVacanciesPage && (
                <div style={{ borderBottom: '1px solid #0F0F1033' }}>
                    <div className={styles.wrapper}>
                        <SearchComponent
                        searchText={filters.searchText}
                        onSearchTextChange={(text: string) =>
                            dispatch(setSearchText(text))
                        }
                        onSearchTextUpdate={(text) => updateSearchParams({ searchText: text })} />
                    </div>
                </div>
            )}

            <Box className={styles.wrapper}>
                <Outlet />
            </Box>
        </>
    )
}