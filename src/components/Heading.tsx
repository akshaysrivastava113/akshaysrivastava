interface HeadingProps {
  headingText: string;
  className?: string;
}

function Heading(props: HeadingProps) {
    return(
        <div className="flex flex-col m-2 p-2">
            <h1 className="text-3xl m-1">{props.headingText}</h1>
            <span className="w-12 h-1 bg-red-500 m-1"></span>
        </div>
    )
}

export default Heading;