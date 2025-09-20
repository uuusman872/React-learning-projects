const SelectInput = ({label, name, value, onChange, options})=> {
    return (
        <div className='mb-4'>
                <label className='block font-semibold'>{label}</label>
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className='w-full p-2 border rounded-lg'
                >
                    {
                        options.map((op) => (
                                <option value={op.value} key={op.value}>{op.label}</option>
                            )
                        )
                    }
                </select>
            </div>
    )
}

export default SelectInput