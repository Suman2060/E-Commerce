const ProductSkeleton = () => {
    return (
        <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
            {/* Image Place holder */}
            <div className="bg-slate-200 animate-pulse rounded-xl h-48 w-full"/>

            {/* categorty badge placehiolder */}
            <div className="bg-slate-200 animate-pulse rounded-full h-4 w-20"/>

            {/* title placeholder */}
            <div className="bg-slate-200 animate-pulse rounded h-4 w-full"/>
            <div className="bg-slate-200 animate-pulse rounded h-4 w-3/4"/>

            {/* Rating placeholder */}
            <div className="bg-slate-200 animate-pulse rounded h-4 w-28"/>

            {/* price and button */}
            <div className="flex items-center justify-between mt-auto pt-2">
                <div className="bg-slate-200 animate-pulse rounded h-6 w-16"/>
                <div className="bg-slate-200 animate-pulse rounded-xl h-9 w-24"/>

            </div>
        </div>
    )

}

export default ProductSkeleton