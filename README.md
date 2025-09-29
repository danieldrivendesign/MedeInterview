Before starting a project, please call "npm install" inside "client" folder to install all node_modules.

Basic structure: 
* Mede.Library - .Net library project with some data and business logic.
* Mede.Api - .Net WebApi project with API controllers.
* client - React App project.

To Start the app, you need first to start "Mede.Api" project and then "Client Start" in Rider. This will open an app in the browser.

Mede.Api uses Dependency injections to inject services into the controller. Also to retrieve some data and update them, you need to use Repository classes from "Mede.Library".

React app uses Redux, React-Router, Redux. Also it has Vite library for building.

React Router main logic is located in PageContent file. Here we specify routes.

## Redux
Redux main logic is located in "redux" folder. "store.ts" specify what slices are used. Then for each business logic area, you might need separate Redux slice. Such slice should have its own "slice" (e.g. "appSlice.ts") file with initial state and reducers.

There are reducers that changes state. Those are inside slice declaration. Also there are reducers that do some additional logic, those are separate functions.

To pull data from Redux, please use "useAppSelector" hook in your components. To call reducers, please call "dispatch" function that comes from "useAppDispatch" hook.

## Blueprint
You can check Blueprint library here: https://blueprintjs.com/docs/
